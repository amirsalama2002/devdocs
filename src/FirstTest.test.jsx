import { render, screen } from '@testing-library/react';
import Home from "./pages/Home";

test("HomePage renders the header", () => {
    render(<Home/>);

    const elements = screen.getAllByText(/laravel docs/i);
    expect(elements.length).toBeGreaterThan(0); // بيتأكد إن في عنصر واحد على الأقل
});
