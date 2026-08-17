// Write your code here
import './index.css'

const DenominationItem = props => {
  const {denominationDetails, updateBalance} = props
  const {value} = denominationDetails

  const onButtonClicked = () => {
    updateBalance(value)
  }

  return (
    <li className="list-content">
      <button type="button" className="button" onClick={onButtonClicked}>
        {value}
      </button>
    </li>
  )
}

export default DenominationItem
