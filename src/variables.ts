import type ModuleInstance from './main.js'

export type VariablesSchema = {
	last_udp_message: string
	last_udp_sender_ip: string
	last_udp_sender_port: string
}

export function UpdateVariableDefinitions(self: ModuleInstance): void {
	self.setVariableDefinitions({
		last_udp_message: {
			name: 'Last UDP Message Received',
		},
		last_udp_sender_ip: {
			name: 'Last UDP Sender IP',
		},
		last_udp_sender_port: {
			name: 'Last UDP Sender Port',
		},
	})

	self.setVariableValues({
		last_udp_message: 'Waiting for UDP message...',
		last_udp_sender_ip: 'Unknown',
		last_udp_sender_port: 'Unknown',
	})
}
