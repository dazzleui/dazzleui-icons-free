import {createElement} from "react";
import {LinearMoneyWallet} from "../icons/LinearMoneyWallet.js";
const styles={linear:LinearMoneyWallet};
function Wallet({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {Wallet};
