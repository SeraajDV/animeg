
import Input from './Input/Input'
import './SearchOrAdd.css'
import AddButton from './AddButton/AddButton'
import AlphaSortButton from './AlphaSortButton/AlphaSortButton'

export default function SearchOrAdd() {
  return (
    <div className='SearchOrAdd'>
      <Input />
      <div className='Buttons'>
      <AddButton />
      <AlphaSortButton />
      </div>
    </div>
  )
}
