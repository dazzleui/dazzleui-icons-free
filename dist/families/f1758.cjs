const {createElement}=require("react");
const {LinearArrowsArrowDownRight}=require("../icons/LinearArrowsArrowDownRight.cjs");
const styles={linear:LinearArrowsArrowDownRight};
function ArrowDownRight({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.ArrowDownRight=ArrowDownRight;
