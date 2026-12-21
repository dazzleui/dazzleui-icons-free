const {createElement}=require("react");
const {LinearArrowsArrowSquareLeft}=require("../icons/LinearArrowsArrowSquareLeft.cjs");
const styles={linear:LinearArrowsArrowSquareLeft};
function ArrowSquareLeft({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.ArrowSquareLeft=ArrowSquareLeft;
