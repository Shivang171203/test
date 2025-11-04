// test-api.js
// Simple script to test the API endpoints

const axios = require('axios');

const API_BASE_URL = 'http://localhost:5000/api/todos';

async function testAPI() {
  try {
    console.log('Testing Todo API...\n');
    
    // Test GET all todos
    console.log('1. GET all todos:');
    const getAllResponse = await axios.get(API_BASE_URL);
    console.log(`Status: ${getAllResponse.status}`);
    console.log(`Found ${getAllResponse.data.length} todos\n`);
    
    // Test CREATE a new todo
    console.log('2. CREATE a new todo:');
    const newTodo = {
      title: 'Test Todo',
      description: 'This is a test todo item',
      priority: 'medium'
    };
    
    const createResponse = await axios.post(API_BASE_URL, newTodo);
    console.log(`Status: ${createResponse.status}`);
    console.log(`Created todo with ID: ${createResponse.data._id}\n`);
    
    // Test GET the newly created todo
    console.log('3. GET the newly created todo:');
    const getOneResponse = await axios.get(`${API_BASE_URL}/${createResponse.data._id}`);
    console.log(`Status: ${getOneResponse.status}`);
    console.log(`Todo: ${getOneResponse.data.title}\n`);
    
    // Test UPDATE the todo
    console.log('4. UPDATE the todo:');
    const updateData = {
      completed: true,
      description: 'This is an updated test todo item'
    };
    
    const updateResponse = await axios.patch(`${API_BASE_URL}/${createResponse.data._id}`, updateData);
    console.log(`Status: ${updateResponse.status}`);
    console.log(`Updated todo completed: ${updateResponse.data.completed}\n`);
    
    // Test DELETE the todo
    console.log('5. DELETE the todo:');
    const deleteResponse = await axios.delete(`${API_BASE_URL}/${createResponse.data._id}`);
    console.log(`Status: ${deleteResponse.status}`);
    console.log(`${deleteResponse.data.message}\n`);
    
    console.log('All tests passed!');
  } catch (error) {
    console.error('Test failed:', error.response?.data || error.message);
  }
}

// Run the test
testAPI();