const {createElement}=require("react");
const {LinearPeopleUserMinusAlt1}=require("../icons/LinearPeopleUserMinusAlt1.cjs");
const styles={linear:LinearPeopleUserMinusAlt1};
function UserMinusAlt1({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.UserMinusAlt1=UserMinusAlt1;
