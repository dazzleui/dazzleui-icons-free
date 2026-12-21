import {createElement} from "react";
import {LinearPeopleUserCheckAlt1} from "../icons/LinearPeopleUserCheckAlt1.js";
const styles={linear:LinearPeopleUserCheckAlt1};
function UserCheckAlt1({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {UserCheckAlt1};
