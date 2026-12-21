const {createElement}=require("react");
const {LinearPeopleBed}=require("../icons/LinearPeopleBed.cjs");
const styles={linear:LinearPeopleBed};
function Bed({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.Bed=Bed;
