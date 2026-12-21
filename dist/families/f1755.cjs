const {createElement}=require("react");
const {LinearArrowsArrowDownArrowUp}=require("../icons/LinearArrowsArrowDownArrowUp.cjs");
const styles={linear:LinearArrowsArrowDownArrowUp};
function ArrowDownArrowUp({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.ArrowDownArrowUp=ArrowDownArrowUp;
