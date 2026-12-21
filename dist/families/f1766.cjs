const {createElement}=require("react");
const {LinearArrowsArrowDown}=require("../icons/LinearArrowsArrowDown.cjs");
const styles={linear:LinearArrowsArrowDown};
function ArrowDown({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.ArrowDown=ArrowDown;
