

function CategoryFilter({categories, selected, onSelect}) {
  return (
    <div className="filters">
        {categories.map((cat) =>(
            <button key ={cat} className={selected === cat ? 'chip chip-active' : 'chip'} onClick={() => onSelect(cat)}>
                {cat}
            </button>
        ))}
    </div>
  )
}

export default CategoryFilter