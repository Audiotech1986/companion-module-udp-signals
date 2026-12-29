import type { ModuleSchema } from './main.js'
import type ModuleInstance from './main.js'
import type { CompanionPresetDefinitions, CompanionPresetSection } from '@companion-module/base'

export function UpdatePresets(self: ModuleInstance): void {
	const structure: CompanionPresetSection[] = [
		{
			id: 'udp_signals',
			name: 'UDP Signals',
			description: 'Ready-made two-state UDP feedbacks.',
			definitions: ['on_air', 'recording', 'stage_manager_ready', 'sound_ready', 'general_signal'],
		},
	]

	const presets: CompanionPresetDefinitions<ModuleSchema> = {}

	presets['on_air'] = {
		type: 'simple',
		name: 'On Air',
		style: {
			text: 'ON AIR',
			size: 'auto',
			color: 0xffffff,
			bgcolor: 0xd71920,
			show_topbar: false,
		},
		steps: [],
		feedbacks: [
			{
				feedbackId: 'udp_signal',
				options: {
					message1: 'ON_AIR',
					text1: 'ON AIR',
					bgcolor1: 0xd71920,
					color1: 0xffffff,
					message2: 'OFF_AIR',
					text2: 'OFF AIR',
					bgcolor2: 0x000000,
					color2: 0xffffff,
				},
			},
		],
	}

	presets['recording'] = {
		type: 'simple',
		name: 'Recording',
		style: {
			text: 'RECORDING',
			size: 'auto',
			color: 0xffffff,
			bgcolor: 0xd71920,
			show_topbar: false,
		},
		steps: [],
		feedbacks: [
			{
				feedbackId: 'udp_signal',
				options: {
					message1: 'REC_ON',
					text1: 'RECORDING',
					bgcolor1: 0xd71920,
					color1: 0xffffff,
					message2: 'REC_OFF',
					text2: 'NOT RECORDING',
					bgcolor2: 0x000000,
					color2: 0xffffff,
				},
			},
		],
	}

	presets['stage_manager_ready'] = {
		type: 'simple',
		name: 'Stage Manager Ready',
		style: {
			text: 'STAGE MANAGER READY',
			size: 'auto',
			color: 0x000000,
			bgcolor: 0xf59e0b,
			show_topbar: false,
		},
		steps: [],
		feedbacks: [
			{
				feedbackId: 'udp_signal',
				options: {
					message1: 'LED1_ON',
					text1: 'STAGE MANAGER READY',
					bgcolor1: 0xf59e0b,
					color1: 0x000000,
					message2: 'LED1_OFF',
					text2: 'STAGE MANAGER NOT READY',
					bgcolor2: 0x000000,
					color2: 0xffffff,
				},
			},
		],
	}

	presets['sound_ready'] = {
		type: 'simple',
		name: 'Sound Ready',
		style: {
			text: 'SOUND READY',
			size: 'auto',
			color: 0x000000,
			bgcolor: 0x16a34a,
			show_topbar: false,
		},
		steps: [],
		feedbacks: [
			{
				feedbackId: 'udp_signal',
				options: {
					message1: 'LED2_ON',
					text1: 'SOUND READY',
					bgcolor1: 0x16a34a,
					color1: 0x000000,
					message2: 'LED2_OFF',
					text2: 'SOUND NOT READY',
					bgcolor2: 0x000000,
					color2: 0xffffff,
				},
			},
		],
	}
	presets['general_signal'] = {
		type: 'simple',
		name: 'General Purpose Signal',
		style: {
			text: 'OFF',
			size: 'auto',
			color: 0xffffff,
			bgcolor: 0x000000,
			show_topbar: false,
		},
		steps: [],
		feedbacks: [
			{
				feedbackId: 'udp_signal',
				options: {
					message1: 'ON',
					text1: 'ON',
					bgcolor1: 0x16a34a,
					color1: 0xffffff,
					message2: 'OFF',
					text2: 'OFF',
					bgcolor2: 0x000000,
					color2: 0xffffff,
				},
			},
		],
	}
	self.setPresetDefinitions(structure, presets)
}
