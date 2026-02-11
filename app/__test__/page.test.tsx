import Page from "../page"
import {render,screen} from '@testing-library/react'

describe('Page test',function(){

    it('render page',function(){
        render(<Page/>)

        expect(screen.getByText('Testing Jest')).toBeDefined();
    })

})