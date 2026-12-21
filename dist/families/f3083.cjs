const {createElement}=require("react");
const {LinearPeopleUserCheckAlt1}=require("../icons/LinearPeopleUserCheckAlt1.cjs");
const styles={linear:LinearPeopleUserCheckAlt1};
function UserCheckAlt1({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.UserCheckAlt1=UserCheckAlt1;
