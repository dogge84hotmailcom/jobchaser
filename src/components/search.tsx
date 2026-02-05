
type PropsHandler = {
    onSearchChange : (event: React.ChangeEvent<HTMLInputElement>) => void
    searchword: string
}

export default function SearchInput ({onSearchChange, searchword} : PropsHandler){

const handleSubmit = (eve: React.FormEvent<HTMLFormElement>) => {
    eve.preventDefault()
}

    return (
<form onSubmit = {handleSubmit}>
        <label> 
            Search job position:
        <input className="inputSearchWord" type="text" value={searchword} onChange={onSearchChange}></input>   
        </label>
    <button>Submit</button>  
</form>
    
            
    )
}

