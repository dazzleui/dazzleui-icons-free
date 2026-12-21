const {createElement}=require("react");
const {LinearArrowsMoveAlt}=require("../icons/LinearArrowsMoveAlt.cjs");
const styles={linear:LinearArrowsMoveAlt};
function MoveAlt({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.MoveAlt=MoveAlt;
