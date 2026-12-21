const {createElement}=require("react");
const {LinearArrowsArrowRightToBracket}=require("../icons/LinearArrowsArrowRightToBracket.cjs");
const styles={linear:LinearArrowsArrowRightToBracket};
function ArrowRightToBracket({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.ArrowRightToBracket=ArrowRightToBracket;
