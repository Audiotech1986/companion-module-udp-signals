import { InstanceBase, InstanceStatus, type SomeCompanionConfigField } from '@companion-module/base'
import { GetConfigFields, type ModuleConfig } from './config.js'
import { UpdateVariableDefinitions, type VariablesSchema } from './variables.js'
import { UpgradeScripts } from './upgrades.js'
import { UpdateActions, type ActionsSchema } from './actions.js'
import { UpdateFeedbacks, type FeedbacksSchema } from './feedbacks.js'
import { UpdatePresets } from './presets.js'

export type ModuleSchema = {
	config: ModuleConfig
	secrets: undefined
	actions: ActionsSchema
	feedbacks: FeedbacksSchema
	variables: VariablesSchema
}

export { UpgradeScripts }

type UdpFeedbackOptions = {
	message1: string
	text1: string
	bgcolor1: number
	color1: number
	message2: string
	text2: string
	bgcolor2: number
	color2: number
}

export default class ModuleInstance extends InstanceBase<ModuleSchema> {
	config!: ModuleConfig

	private udpSocket: ReturnType<ModuleInstance['createSharedUdpSocket']> | undefined

	private feedbackStates = new Map<string, 1 | 2>()

	private feedbackOptions = new Map<string, UdpFeedbackOptions>()

	constructor(internal: unknown) {
		super(internal)
	}

	async init(config: ModuleConfig): Promise<void> {
		this.config = config

		this.updateStatus(InstanceStatus.Ok)

		this.updateActions()
		this.updateFeedbacks()
		this.updatePresets()
		this.updateVariableDefinitions()

		this.startUdpListener()
	}

	private startUdpListener(): void {
		this.stopUdpListener()

		this.udpSocket = this.createSharedUdpSocket('udp4')

		this.udpSocket.on('listening', () => {
			this.log('info', `UDP Signals listening on port ${this.config.port}`)
		})

		this.udpSocket.on('message', (message, remoteInfo) => {
			const receivedMessage = message.toString('utf8').trim()

			this.log('info', `UDP received: "${receivedMessage}" from ${remoteInfo.address}:${remoteInfo.port}`)

			this.setVariableValues({
				last_udp_message: receivedMessage,
				last_udp_sender_ip: remoteInfo.address,
				last_udp_sender_port: remoteInfo.port.toString(),
			})

			this.processUdpMessage(receivedMessage)
		})

		this.udpSocket.on('error', (error) => {
			this.log('error', `UDP listener error: ${error.message}`)
		})

		this.udpSocket.bind(this.config.port)
	}

	private processUdpMessage(receivedMessage: string): void {
		for (const [feedbackId, options] of this.feedbackOptions.entries()) {
			if (receivedMessage === options.message1.trim() && options.message1.trim() !== '') {
				this.feedbackStates.set(feedbackId, 1)
			} else if (receivedMessage === options.message2.trim() && options.message2.trim() !== '') {
				this.feedbackStates.set(feedbackId, 2)
			}
		}

		this.checkFeedbacks('udp_signal')
	}

	getUdpFeedbackStyle(
		feedbackId: string,
		options: UdpFeedbackOptions,
	): {
		text: string
		bgcolor: number
		color: number
	} {
		this.feedbackOptions.set(feedbackId, options)

		const state = this.feedbackStates.get(feedbackId)

		if (state === 1) {
			return {
				text: options.text1,
				bgcolor: options.bgcolor1,
				color: options.color1,
			}
		}

		if (state === 2) {
			return {
				text: options.text2,
				bgcolor: options.bgcolor2,
				color: options.color2,
			}
		}

		return {
			text: options.text2,
			bgcolor: options.bgcolor2,
			color: options.color2,
		}
	}

	removeUdpFeedback(feedbackId: string): void {
		this.feedbackOptions.delete(feedbackId)
		this.feedbackStates.delete(feedbackId)
	}

	private stopUdpListener(): void {
		if (this.udpSocket) {
			this.udpSocket.close()
			this.udpSocket = undefined
		}
	}

	async destroy(): Promise<void> {
		this.stopUdpListener()
		this.feedbackOptions.clear()
		this.feedbackStates.clear()
		this.log('debug', 'UDP Signals stopped')
	}

	async configUpdated(config: ModuleConfig): Promise<void> {
		this.config = config
		this.startUdpListener()
	}

	getConfigFields(): SomeCompanionConfigField[] {
		return GetConfigFields()
	}

	updateActions(): void {
		UpdateActions(this)
	}

	updateFeedbacks(): void {
		UpdateFeedbacks(this)
	}

	updatePresets(): void {
		UpdatePresets(this)
	}

	updateVariableDefinitions(): void {
		UpdateVariableDefinitions(this)
	}
}
