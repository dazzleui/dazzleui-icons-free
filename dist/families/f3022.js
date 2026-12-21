import {createElement} from "react";
import {LinearMoneyCoin} from "../icons/LinearMoneyCoin.js";
const styles={linear:LinearMoneyCoin};
function Coin({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {Coin};
