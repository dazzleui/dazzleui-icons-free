const {createElement}=require("react");
const {LinearArrowsArrowNarrowUp}=require("../icons/LinearArrowsArrowNarrowUp.cjs");
const styles={linear:LinearArrowsArrowNarrowUp};
function ArrowNarrowUp({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.ArrowNarrowUp=ArrowNarrowUp;
