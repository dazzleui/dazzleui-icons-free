const {createElement}=require("react");
const {LinearArrowsCursorAlt}=require("../icons/LinearArrowsCursorAlt.cjs");
const styles={linear:LinearArrowsCursorAlt};
function CursorAlt({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.CursorAlt=CursorAlt;
