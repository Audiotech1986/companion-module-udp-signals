import { networkInterfaces } from 'node:os'
import type { SomeCompanionConfigField } from '@companion-module/base'

export type ModuleConfig = {
	port: number
}

function GetLocalIPAddresses(): string {
	const interfaces = networkInterfaces()
	const addresses: string[] = []

	for (const [name, networkAddresses] of Object.entries(interfaces)) {
		if (!networkAddresses) continue

		for (const address of networkAddresses) {
			if (address.family === 'IPv4' && !address.internal) {
				addresses.push(`${name}: ${address.address}`)
			}
		}
	}

	if (addresses.length === 0) {
		return 'No local network IPv4 address detected.'
	}

	return addresses.join('\n')
}

export function GetConfigFields(): SomeCompanionConfigField[] {
	return [
		{
			type: 'static-text',
			id: 'local_ip_address',
			label: 'Local Network IP Address',
			width: 12,
			value: GetLocalIPAddresses() + '\n\nSend UDP messages to one of these addresses using the listening port below.',
		},
		{
			type: 'number',
			id: 'port',
			label: 'UDP Listening Port',
			width: 6,
			min: 1,
			max: 65535,
			default: 5005,
		},
	]
}
