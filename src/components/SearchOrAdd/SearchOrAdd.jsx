import React from 'react'
import Input from './Input/Input'
import SearchButton from './SearchButton/SearchButton'
import './SearchOrAdd.css'
import AddButton from './AddButton/AddButton'

export default function SearchOrAdd() {
  return (
    <div className='SearchOrAdd'>
      <Input />
      <SearchButton />
      <AddButton />
    </div>
  )
}
