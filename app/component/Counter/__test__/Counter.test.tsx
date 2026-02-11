import { render, screen } from "@testing-library/react"
import Counter from "../Counter"
import userEvent from '@testing-library/user-event'

const renderElement = ()=>{

    render(<Counter/>);

}



describe('Counter componet',function(){

    beforeEach(()=>{
        jest.clearAllMocks();
    })

    it('shouold display counter default to zero',function(){

      renderElement();

     
     expect(screen.getByText(/Counter:/i)).toBeInTheDocument();
     expect(screen.getByText('0')).toBeInTheDocument();

    })
    it('should counter increment by one',async function(){
      
      renderElement()

      const getIncrement = screen.getByRole('button',{name:'Increment'});

      await userEvent.click(getIncrement);

     expect(screen.getByText(/Counter:/i)).toBeInTheDocument();
     expect(screen.getByText('1')).toBeInTheDocument();
    })
    it('should counter decrement to one',async function(){
      renderElement()

      const decrement = screen.getByRole('button',{name:'Decrement'});

      await userEvent.click(decrement);

     expect(screen.getByText(/Counter:/i)).toBeInTheDocument();
     expect(screen.getByText('0')).toBeInTheDocument();
    })

})