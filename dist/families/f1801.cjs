const {createElement}=require("react");
const {LinearArrowsArrowSquareRight}=require("../icons/LinearArrowsArrowSquareRight.cjs");
const styles={linear:LinearArrowsArrowSquareRight};
function ArrowSquareRight({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.ArrowSquareRight=ArrowSquareRight;
