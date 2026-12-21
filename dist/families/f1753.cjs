const {createElement}=require("react");
const {LinearArrowsArrowDown91}=require("../icons/LinearArrowsArrowDown91.cjs");
const styles={linear:LinearArrowsArrowDown91};
function ArrowDown91({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.ArrowDown91=ArrowDown91;
