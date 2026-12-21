import {createElement} from "react";
import {LinearMoneyWalletMinus} from "../icons/LinearMoneyWalletMinus.js";
const styles={linear:LinearMoneyWalletMinus};
function WalletMinus({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {WalletMinus};
