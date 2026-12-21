import {createElement} from "react";
import {LinearMoneyCoinAlt} from "../icons/LinearMoneyCoinAlt.js";
const styles={linear:LinearMoneyCoinAlt};
function CoinAlt({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {CoinAlt};
