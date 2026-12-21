const {createElement}=require("react");
const {LinearArrowsArrowSquareDownRight}=require("../icons/LinearArrowsArrowSquareDownRight.cjs");
const styles={linear:LinearArrowsArrowSquareDownRight};
function ArrowSquareDownRight({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.ArrowSquareDownRight=ArrowSquareDownRight;
