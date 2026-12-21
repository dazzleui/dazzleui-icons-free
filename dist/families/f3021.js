import {createElement} from "react";
import {LinearMoneyCoinVertical} from "../icons/LinearMoneyCoinVertical.js";
const styles={linear:LinearMoneyCoinVertical};
function CoinVertical({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {CoinVertical};
