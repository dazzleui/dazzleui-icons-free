const {createElement}=require("react");
const {LinearArrowsArrowNarrowLeftMove}=require("../icons/LinearArrowsArrowNarrowLeftMove.cjs");
const styles={linear:LinearArrowsArrowNarrowLeftMove};
function ArrowNarrowLeftMove({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.ArrowNarrowLeftMove=ArrowNarrowLeftMove;
