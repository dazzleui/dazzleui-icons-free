import {createElement} from "react";
import {LinearMoneyVault} from "../icons/LinearMoneyVault.js";
const styles={linear:LinearMoneyVault};
function Vault({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {Vault};
