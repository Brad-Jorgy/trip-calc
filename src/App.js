import React, { useState } from 'react';
import './App.css';

function App() {

  const [groups, setGroups] = useState([
    { name: 'Group 1', amount: '', items: [{ label: '', amount: '' }] },
  ]);

  const addGroup = () => setGroups(prev => [...prev, { name: `Group ${prev.length + 1}`, amount: '', items: [{ label: '', amount: '' }] }]);

  const removeGroup = (gIndex) => {
    setGroups(prev => prev.filter((_, i) => i !== gIndex));
  };

  // Generic input handler for any group-level or item-level field.
  // Usage: 
  // - Group name: handleInputChange(gIndex, { field: 'name' }, value)
  // - Group amount: handleInputChange(gIndex, { field: 'amount' }, value)
  // - Item: handleInputChange(gIndex, { field: 'item', iIndex }, value)
  const handleInputChange = (gIndex, meta, value) => {
    setGroups(prev => {
      const copy = [...prev];
      const group = { ...copy[gIndex] };

      if (meta.field === 'name' || meta.field === 'amount') {
        group[meta.field] = value;
      } else if (meta.field === 'item') {
        const itemsCopy = [...(group.items || [])];
        // normalize string-style items to object
        const raw = itemsCopy[meta.iIndex];
        const item = typeof raw === 'string' ? { label: raw, amount: '' } : { ...(raw || { label: '', amount: '' }) };
        // subField indicates which property on the item (e.g., 'label' or 'amount')
        const sub = meta.subField || 'label';
        item[sub] = value;
        itemsCopy[meta.iIndex] = item;
        group.items = itemsCopy;
      }

      copy[gIndex] = group;
      return copy;
    }); 
  };
  
  const addItem = (gIndex) => {
    setGroups(prev => {
      const copy = [...prev];
      copy[gIndex] = { ...copy[gIndex], items: [...copy[gIndex].items, { label: '', amount: '' }] };
      return copy;
    });
  };

  const removeItem = (gIndex, iIndex) => {
    setGroups(prev => {
      const copy = [...prev];
      copy[gIndex] = { ...copy[gIndex], items: copy[gIndex].items.filter((_, j) => j !== iIndex) };
      return copy;
    });
  };

  // const handleItemChange = (gIndex, iIndex, value) => {
  //   setGroups(prev => {
  //     const copy = [...prev];
  //     const itemsCopy = [...copy[gIndex].items];
  //     itemsCopy[iIndex] = value;
  //     copy[gIndex] = { ...copy[gIndex], items: itemsCopy };
  //     return copy;
  //   });
  // };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Normalize numeric strings to numbers (or null when empty)
    const normalized = groups.map(g => ({
      ...g,
      amount: g.amount === '' ? null : Number(g.amount),
      items: (g.items || []).map(it => ({ ...it, amount: it.amount === '' ? null : Number(it.amount) })),
    }));

    console.log('Submitted groups (normalized):', normalized);
    alert('Submitted: ' + JSON.stringify(normalized, null, 2));
  };

  return (
    <div className="App">
      <header className="App-header">
        <h2>Nested Dynamic Inputs</h2>
        <form onSubmit={handleSubmit} style={{ width: '100%', maxWidth: 760 }}>
          {groups.map((group, gIdx) => (
            <div key={gIdx} style={{ border: '1px solid rgba(255,255,255,0.1)', padding: 12, borderRadius: 6, marginBottom: 12 }}>
              <div style={{ display: 'flex', gap: 8, alignItems: 'center', marginBottom: 8 }}>
                <input
                  name={`groups[${gIdx}].name`}
                  value={group.name}
                  onChange={(e) => handleInputChange(gIdx, { field: 'name' }, e.target.value)}
                  placeholder={`Group ${gIdx + 1} name`}
                  style={{ flex: 1, padding: 6 }}
                />
                <input
                  name={`groups[${gIdx}].amount`}
                  type="number"
                  value={group.amount}
                  onChange={(e) => handleInputChange(gIdx, { field: 'amount' }, e.target.value)}
                  placeholder="Amount"
                  style={{ width: 120, padding: 6 }}
                />
                <button type="button" onClick={() => removeGroup(gIdx)} style={{ padding: '6px 8px' }}>
                  Remove group
                </button>
              </div>

              {group.items.map((it, iIdx) => {
                const item = typeof it === 'string' ? { label: it, amount: '' } : it;
                return (
                  <div key={iIdx} style={{ display: 'flex', gap: 8, marginBottom: 8, alignItems: 'center' }}>
                    <label style={{ minWidth: 36 }}>#{iIdx + 1}</label>
                    <input
                      name={`groups[${gIdx}].items[${iIdx}].label`}
                      value={item.label}
                      onChange={(e) => handleInputChange(gIdx, { field: 'item', iIndex: iIdx, subField: 'label' }, e.target.value)}
                      placeholder={`Item ${iIdx + 1}`}
                      style={{ flex: 1, padding: 6 }}
                    />
                    <input
                      name={`groups[${gIdx}].items[${iIdx}].amount`}
                      type="number"
                      value={item.amount}
                      onChange={(e) => handleInputChange(gIdx, { field: 'item', iIndex: iIdx, subField: 'amount' }, e.target.value)}
                      placeholder="Amount"
                      style={{ width: 120, padding: 6 }}
                    />
                    <button type="button" onClick={() => removeItem(gIdx, iIdx)} style={{ padding: '6px 8px' }}>
                      Remove
                    </button>
                  </div>
                );
              })}

              <div style={{ display: 'flex', gap: 8 }}>
                <button type="button" onClick={() => addItem(gIdx)} style={{ padding: '6px 10px' }}>
                  Add item
                </button>
              </div>
            </div>
          ))}

          <div style={{ display: 'flex', gap: 8, marginTop: 8 }}>
            <button type="button" onClick={addGroup} style={{ padding: '8px 12px' }}>
              Add group
            </button>
            <button type="submit" style={{ padding: '8px 12px' }}>
              Submit
            </button>
          </div>
        </form>
      </header>
    </div>
  );
}

export default App;

