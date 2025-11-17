jest.mock("react-chartjs-2", () => ({
    Line: () => <div data-testid="mock-chart" />,
}));
