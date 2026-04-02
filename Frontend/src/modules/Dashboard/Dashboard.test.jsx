import { render, screen } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import Dashboard from './Dashboard';
import { BrowserRouter } from 'react-router-dom';
import * as reactRedux from 'react-redux';
import React from 'react';

// Mock the child components to simplify the test
vi.mock('./components/Sidebar', () => ({ default: () => <div data-testid="sidebar">Sidebar</div> }));
vi.mock('./components/DashboardHeader', () => ({ default: () => <div data-testid="header">Header</div> }));
vi.mock('./components/HomeView', () => ({ default: () => <div data-testid="home-view">Home View</div> }));
vi.mock('./components/JournalView', () => ({ default: () => <div data-testid="journal-view">Journal View</div> }));
vi.mock('./components/AccountsView', () => ({ default: () => <div data-testid="accounts-view">Accounts View</div> }));
vi.mock('./components/SettingsView', () => ({ default: () => <div data-testid="settings-view">Settings View</div> }));
vi.mock('./components/GoalsView', () => ({ default: () => <div data-testid="goals-view">Goals View</div> }));
vi.mock('../Trades/components/AddTrade', () => ({ default: () => <div data-testid="add-trade">Add Trade</div> }));
vi.mock('../Trades/components/ImportTrade', () => ({ default: () => <div data-testid="import-trade">Import Trade</div> }));
vi.mock('../Accounts/components/AddAccount', () => ({ default: () => <div data-testid="add-account">Add Account</div> }));

describe('Dashboard Component', () => {
    it('renders null if user is not authenticated', () => {
        const useSelectorMock = vi.spyOn(reactRedux, 'useSelector');
        const useDispatchMock = vi.spyOn(reactRedux, 'useDispatch');
        useDispatchMock.mockReturnValue(vi.fn());

        const mockState = {
            auth: { user: null },
            trade: { trades: [], isLoading: false, isError: false, message: '', currentPage: 1, totalPages: 1, totalCount: 0 },
            account: { accounts: [], isLoading: false }
        };
        useSelectorMock.mockImplementation((selector) => selector(mockState));

        const { container } = render(
            <BrowserRouter>
                <Dashboard />
            </BrowserRouter>
        );
        expect(container).toBeEmptyDOMElement();
    });

    it('renders dashboard subcomponents when user is authenticated', () => {
        const useSelectorMock = vi.spyOn(reactRedux, 'useSelector');
        const useDispatchMock = vi.spyOn(reactRedux, 'useDispatch');
        useDispatchMock.mockReturnValue(vi.fn());

        const mockState = {
            auth: { user: { id: '1', name: 'Test User' } },
            trade: { trades: [], isLoading: false, isError: false, message: '', currentPage: 1, totalPages: 1, totalCount: 0 },
            account: { accounts: [], isLoading: false }
        };
        useSelectorMock.mockImplementation((selector) => selector(mockState));

        render(
            <BrowserRouter>
                <Dashboard />
            </BrowserRouter>
        );

        expect(screen.getByTestId('sidebar')).toBeInTheDocument();
        expect(screen.getByTestId('header')).toBeInTheDocument();
        expect(screen.getByTestId('home-view')).toBeInTheDocument();
    });
});
