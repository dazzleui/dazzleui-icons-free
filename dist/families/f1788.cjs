const {createElement}=require("react");
const {LinearArrowsArrowRightFromBracket}=require("../icons/LinearArrowsArrowRightFromBracket.cjs");
const styles={linear:LinearArrowsArrowRightFromBracket};
function ArrowRightFromBracket({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.ArrowRightFromBracket=ArrowRightFromBracket;
