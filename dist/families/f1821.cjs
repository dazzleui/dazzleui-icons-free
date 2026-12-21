const {createElement}=require("react");
const {LinearArrowsArrowsUpDown}=require("../icons/LinearArrowsArrowsUpDown.cjs");
const styles={linear:LinearArrowsArrowsUpDown};
function ArrowsUpDown({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.ArrowsUpDown=ArrowsUpDown;
