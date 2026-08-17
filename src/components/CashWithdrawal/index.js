// Write your code here
import {Component} from 'react'
import DenominationItem from '../DenominationItem'

import './index.css'

class CashWithdrawal extends Component {
  state = {balance: 2000}

  updateBalance = value => {
    this.setState(prevState => ({balance: prevState.balance - value}))
  }

  render() {
    const {denominationsList} = this.props
    const {balance} = this.state
    const name = 'Sarah Williams'
    const initial = name.slice(0, 1)

    return (
      <div className="bg-container">
        <div className="card-container">
          <div className="head-content">
            <p className="name-button">{initial}</p>
            <p className="head">{name}</p>
          </div>
          <div className="your-balance-container">
            <p className="your-balance">Your Balance</p>
            <div>
              <p className="amount">{balance}</p>
              <p className="in-rupees">In Rupees</p>
            </div>
          </div>
          <h1 className="amount">Withdraw</h1>
          <p className="your-balance">CHOOSE SUM (IN RUPEES)</p>
          <ul className="list-container">
            {denominationsList.map(eachDenomination => (
              <DenominationItem
                denominationDetails={eachDenomination}
                key={eachDenomination.id}
                updateBalance={this.updateBalance}
              />
            ))}
          </ul>
        </div>
      </div>
    )
  }
}

export default CashWithdrawal
