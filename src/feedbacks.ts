import type ModuleInstance from './main.js'

export type FeedbacksSchema = {
	udp_signal: {
		type: 'advanced'
		options: {
			message1: string
			text1: string
			bgcolor1: number
			color1: number
			message2: string
			text2: string
			bgcolor2: number
			color2: number
		}
	}
}

export function UpdateFeedbacks(self: ModuleInstance): void {
	self.setFeedbackDefinitions({
		udp_signal: {
			type: 'advanced',
			name: 'UDP Signal - Two States',
			description: 'Changes button appearance when either configured UDP message is received.',
			affectedProperties: ['text', 'bgcolor', 'color'],

			options: [
				{
					type: 'textinput',
					id: 'message1',
					label: 'Stage 1 - Incoming UDP Message',
					default: 'UDPLED1_ON',
				},
				{
					type: 'textinput',
					id: 'text1',
					label: 'Stage 1 - Button Text',
					default: 'ON',
				},
				{
					type: 'colorpicker',
					id: 'bgcolor1',
					label: 'Stage 1 - Background Colour',
					default: 0x00aa00,
				},
				{
					type: 'colorpicker',
					id: 'color1',
					label: 'Stage 1 - Text Colour',
					default: 0xffffff,
				},
				{
					type: 'textinput',
					id: 'message2',
					label: 'Stage 2 - Incoming UDP Message',
					default: 'UPDLED1_OFF',
				},
				{
					type: 'textinput',
					id: 'text2',
					label: 'Stage 2 - Button Text',
					default: 'OFF',
				},
				{
					type: 'colorpicker',
					id: 'bgcolor2',
					label: 'Stage 2 - Background Colour',
					default: 0xaa0000,
				},
				{
					type: 'colorpicker',
					id: 'color2',
					label: 'Stage 2 - Text Colour',
					default: 0xffffff,
				},
			],

			callback: (feedback) => {
				return self.getUdpFeedbackStyle(feedback.id, feedback.options)
			},

			unsubscribe: (feedback) => {
				self.removeUdpFeedback(feedback.id)
			},
		},
	})
}
