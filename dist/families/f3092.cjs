const {createElement}=require("react");
const {LinearPeopleUserPenAlt1}=require("../icons/LinearPeopleUserPenAlt1.cjs");
const styles={linear:LinearPeopleUserPenAlt1};
function UserPenAlt1({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.UserPenAlt1=UserPenAlt1;
