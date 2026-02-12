import { CounterProvider } from "@/app/common/provider/counter.provider"
import { render, screen } from "@testing-library/react";
import GlobalCounter from "../GlobalCounter";
import userEvent from "@testing-library/user-event";

const renderEl = () => {
    return render(<CounterProvider><GlobalCounter/></CounterProvider>)
}

describe('Global counter state', function() {

    it('should display counter from global state', function() {
        renderEl()

        expect(screen.getByText(/Counter/i)).toBeInTheDocument();
        expect(screen.getByText('0')).toBeInTheDocument();
    })

    it('should increment by one', async function() {
        renderEl()

        expect(screen.getByText('0')).toBeInTheDocument();
        
        const increment = screen.getByRole('button', { name: /Increment/i })
        await userEvent.click(increment);
        await userEvent.click(increment);

        expect(screen.getByText('2')).toBeInTheDocument();
    })

    it('should decrement by one', async function() {
        renderEl()

        expect(screen.getByText('0')).toBeInTheDocument();

        const increment = screen.getByRole('button', { name: /Increment/i })
        await userEvent.click(increment);
        await userEvent.click(increment);
        
        const decrement = screen.getByRole('button', { name: /Decrement/i })
        await userEvent.click(decrement);

        expect(screen.getByText('1')).toBeInTheDocument();
    })

    it('should reset to 0',async function(){
        renderEl();

        const increment = screen.getByRole('button', { name: /Increment/i })
        await userEvent.click(increment);
        await userEvent.click(increment);
        
       expect(screen.getByText('2')).toBeInTheDocument();

       const reset = screen.getByRole('button',{name:'Clear'});

       await userEvent.click(reset);

       expect(screen.getByText('0')).toBeInTheDocument();
    })
})