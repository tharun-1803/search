import { Component } from "react"
import DestinationItem from "../DestinationItem"
import "./index.css"

class DestinationSearch extends Component{
    state={searchInput:""}
    onChangeSearchInput=(event)=>{
        this.setState({
            searchInput:event.target.value
        })
    }

    render(){
        const{searchInput}=this.state
        const {destinationsList}=this.props
        const searchResults=destinationsList.filter(eachItem=>
            eachItem.name.toLowerCase().includes(searchInput.toLowerCase())
        )
        return(
            <div className="app-container">
                <div className="container">
                        <h1 className="heading">Destination Search</h1>
                        <div className="search-input-container">
                            <input type="search" placeholder="search" className="input" onChange={this.onChangeSearchInput}/>
                            <img src="https://tinyurl.com/4a38eyb8" alt="search icon" className="search-icon"/>
                        </div>
                        <ul className="destination-list">
                            {searchResults.map(eachItem=>(
                                <DestinationItem destinationDetails={eachItem}/>
                            )
                            )}
                        </ul>
                </div>
            </div>
        )
    }
}

export default DestinationSearch