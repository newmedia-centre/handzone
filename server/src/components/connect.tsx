/*
 * Copyright (c) 2024 NewMedia Centre - Delft University of Technology
 *
 * Licensed under the Apache License, Version 2.0 (the 'License');
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *    http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an 'AS IS' BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */

"use client"

// import dependencies
import { useState } from "react"

// connect to vr button
export const ConnectVR = () => {
	const [open, setOpen] = useState(false)
	const [pin, setPin] = useState('')
	const [error, setError] = useState<string | null>(null)

	const close = () => {
		setPin('')
		setError(null)
		setOpen(false)
	}

	// validate a pin as the logged in user
	const validate = async () => {
		try {
			const res = await fetch('/api/auth/pin', {
				method: 'PUT',
				headers: {
					'Content-Type': 'application/json'
				},
				body: JSON.stringify({ pin }),
			})
			if (!res.ok) {
				const message = await res.text()
				setError(message || (res.status === 403 ? 'You are not logged in' : 'The pin could not be validated'))
				return
			}
		} catch {
			setError('Could not reach the server')
			return
		}
		close()
	}

	return (
		<div>
			<button onClick={() => setOpen(true)} className='w-24 rounded border bg-white p-2 text-center hover:bg-200'>PIN</button>
			<dialog open={open} className='fixed inset-0 z-50 size-full items-center justify-center bg-black/10 open:flex'>
				<form action={validate} className='flex flex-col items-center gap-2 rounded border border-300 bg-white p-4'>
					<input
						type='text'
						name='pin'
						value={pin}
						onChange={e => { setPin(e.target.value); setError(null) }}
						className='rounded border border-300 p-2 hover:bg-50'
						placeholder='Enter the given pin'
					/>
					{error && <p role='alert' className='text-sm text-red-600'>{error}</p>}
					<div className='flex gap-2'>
						<button autoFocus type='button' onClick={close} className='rounded border border-300 bg-stone-50 p-2 hover:bg-stone-100'>Cancel</button>
						<button className='rounded border border-300 bg-stone-50 p-2 hover:bg-stone-100' type='submit'>Validate</button>
					</div>
				</form>
			</dialog>
		</div>
	)
}