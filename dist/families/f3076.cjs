const {createElement}=require("react");
const {LinearPeopleSquareUserCheckAlt}=require("../icons/LinearPeopleSquareUserCheckAlt.cjs");
const styles={linear:LinearPeopleSquareUserCheckAlt};
function SquareUserCheckAlt({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.SquareUserCheckAlt=SquareUserCheckAlt;
