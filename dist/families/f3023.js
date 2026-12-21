import {createElement} from "react";
import {LinearMoneyCoinsAlt} from "../icons/LinearMoneyCoinsAlt.js";
const styles={linear:LinearMoneyCoinsAlt};
function CoinsAlt({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {CoinsAlt};
