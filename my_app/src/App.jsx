import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Ex09 from './components/Ex09'
import Ex10 from './components/Ex10'
import Ex11 from './components/Ex11'
import Ex12 from './components/Ex12'
import Ex13 from './components/Ex13'
import Parent03 from './propsComponents/profile'
import Parent04 from './propsComponents/prEx'
import Welcome from './propsComponents/props01'
import UserCard from './propsComponents/props02'
import Product from './propsComponents/props03'
import Counter01 from './propsComponents/stateCount'
import Counter02 from './propsComponents/stateCount02'
import Alert from './propsComponents/props06'
function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <Alert type="error" message ="오류발생"/>
      <Alert type="success" message ="성공!"/>
      <Alert type="none" message ="알림" />
      <Alert type="none" message ="경고" />
    </>
  )
}

export default App
