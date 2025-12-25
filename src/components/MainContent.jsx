import Dashboard from "./pages/Dashboard";
import Loads from "./pages/Loads";
import Dispatch from "./pages/Dispatch";
import Drivers from "./pages/Drivers";
import Trucks from "./pages/Trucks";
import Invoices from "./pages/Invoices";
import Expenses from "./pages/Expenses";
import Reports from "./pages/Reports";
import Documents from "./pages/Documents";
import Settings from "./pages/Settings";

function MainContent({activeItemId}) {

    // Display the correct content for the page selected
    

    switch(activeItemId) {
        case 1:
            return <Dashboard />;
        case 2:
            return <Loads />;
        case 3:
            return <Dispatch />;
        case 4:
            return <Drivers />;
        case 5:
            return <Trucks />;
        case 6:
            return <Invoices />;
        case 7:
            return <Expenses />;
        case 8:
            return <Reports />;
        case 9:
            return <Documents />;
        case 10:
            return <Settings />
        default:
            return null;
    }

}

export default MainContent;