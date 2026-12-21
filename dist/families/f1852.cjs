const {createElement}=require("react");
const {LinearArrowsCornerRightDown}=require("../icons/LinearArrowsCornerRightDown.cjs");
const styles={linear:LinearArrowsCornerRightDown};
function CornerRightDown({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.CornerRightDown=CornerRightDown;
