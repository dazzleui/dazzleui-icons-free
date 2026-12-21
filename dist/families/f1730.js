import {createElement} from "react";
import {LinearAlertPartyHorn} from "../icons/LinearAlertPartyHorn.js";
const styles={linear:LinearAlertPartyHorn};
function PartyHorn({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {PartyHorn};
