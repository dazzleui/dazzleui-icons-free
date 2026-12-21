import {createElement} from "react";
import {LinearMoneyWalletAlt} from "../icons/LinearMoneyWalletAlt.js";
const styles={linear:LinearMoneyWalletAlt};
function WalletAlt({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {WalletAlt};
