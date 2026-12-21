const {createElement}=require("react");
const {LinearArrowsArrowSquareUp}=require("../icons/LinearArrowsArrowSquareUp.cjs");
const styles={linear:LinearArrowsArrowSquareUp};
function ArrowSquareUp({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.ArrowSquareUp=ArrowSquareUp;
