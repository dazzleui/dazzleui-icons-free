const {createElement}=require("react");
const {LinearArrowsArrowUp}=require("../icons/LinearArrowsArrowUp.cjs");
const styles={linear:LinearArrowsArrowUp};
function ArrowUp({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.ArrowUp=ArrowUp;
