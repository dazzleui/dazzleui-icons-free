import {createElement} from "react";
import {LinearPeopleUserCheckAlt} from "../icons/LinearPeopleUserCheckAlt.js";
const styles={linear:LinearPeopleUserCheckAlt};
function UserCheckAlt({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {UserCheckAlt};
