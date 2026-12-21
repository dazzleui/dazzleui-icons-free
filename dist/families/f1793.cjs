const {createElement}=require("react");
const {LinearArrowsArrowSmDown}=require("../icons/LinearArrowsArrowSmDown.cjs");
const styles={linear:LinearArrowsArrowSmDown};
function ArrowSmDown({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.ArrowSmDown=ArrowSmDown;
