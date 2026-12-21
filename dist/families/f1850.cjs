const {createElement}=require("react");
const {LinearArrowsCornerLeftDown}=require("../icons/LinearArrowsCornerLeftDown.cjs");
const styles={linear:LinearArrowsCornerLeftDown};
function CornerLeftDown({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.CornerLeftDown=CornerLeftDown;
