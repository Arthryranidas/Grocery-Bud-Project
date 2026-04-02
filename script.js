      let isEditing = false;
      let editIndex= null;


      const submitBtn = document.querySelector('.submit');
      const input = document.getElementById('input');
      const alertBox = document.querySelector('.alertBox');
      const groceryContainer = document.querySelector('.grocery-container');
  
      
      const itemArr =  JSON.parse(localStorage.getItem('groceryItems')) || [];

      function saveToLocalStorage() {
        localStorage.setItem('groceryItems',JSON.stringify(itemArr));
      }

      // display alert
      function displayAlert(text,action) {
        alertBox.textContent = text;
        alertBox.classList.add('visible',`alertBox-${action}`);

        setTimeout(() => {
          alertBox.textContent = '';
          alertBox.classList.remove(`alertBox-${action}`);
        }, 1500);
      }

      //set back to default
      function setBackToDefault() {

      }
      

      // button listening 'click' event-
      submitBtn.addEventListener('click',() => {
        addItem();
      });

      function addItem() {
        const item = input.value.trim();
        // if item is empty or not typed:
        if (item === ''){
          displayAlert('Item is not entered!','danger');
          return;
          // or, a pop up msg (optional)-
          // alert('item is not entered!');

          // if item is there or entered:
        } 
          groceryContainer.style.display = 'block';

        if (isEditing) {
          itemArr[editIndex] = item;  // ✅ replace old item
          displayAlert('Item is edited.','success');
          isEditing = false; //reset edit mode
          editIndex = null;
          submitBtn.textContent = 'Submit'; //back to normal 
        } else {
          itemArr.push(item);  //add new item
          displayAlert('Item is added to the list','success');
        }

        saveToLocalStorage();
        renderItems();
      }

      function renderItems(){
         let html = '';

         itemArr.forEach( (item,index) => {
          html +=  `
          <div class="grocery-list" data-index="${index}">
          <p class="item-name">${item}</p>
          <div class="button-container">
            <button class="edit-btn">
              <i class="fas fa-edit"></i>
            </button>
            <button class="trash-btn">
              <i class="fas fa-trash"></i>
            </button>
          </div>
        </div>`;
         }); 

        if (itemArr.length > 0) {
            html += `<button class="clear-btn">Clear Items</button>`;
        }
        
         groceryContainer.innerHTML = html;
         input.value = '';
      }

      groceryContainer.addEventListener('click',(e) => {

        // CLEAR 
        const clearBtn = e.target.closest('.clear-btn');
        if (clearBtn) {
          displayAlert('List is cleared!','success');

          itemArr.length = 0;
          saveToLocalStorage();
          groceryContainer.innerHTML = '';
          groceryContainer.style.display = 'none';
        }

        // DELETE 

        const trashBtn = e.target.closest('.trash-btn');
        if (trashBtn) {
        
          const groceryItem = trashBtn.closest('.grocery-list');
          console.log('grocery item-',groceryItem);
          const index = groceryItem.dataset.index;
          console.log('index-',index);
          itemArr.splice(index, 1);
          saveToLocalStorage();

          // Whenever itemArr changes, the UI becomes outdated unless you re-render it. so this below function is needed-
          renderItems(); //update UI
          displayAlert('Item is deleted.','danger');
      
        }
        // renderItems() is called after clicking the trash button because deleting an item updates the data array, and the UI must be re-rendered to reflect the updated data correctly.

        // EDIT
      const editBtn = e.target.closest('.edit-btn');
      if (editBtn) {
        const groceryItem = editBtn.closest('.grocery-list');
        const index = groceryItem.dataset.index;

        input.value = itemArr[index];
        console.log('input value -',input.value);
        isEditing = true;
        editIndex = index;
        console.log('edit index-',editIndex);
        submitBtn.textContent = 'Update';
      }
          });
