const {createElement}=require("react");
const {LinearFilmVideoStarSharpHalf}=require("../icons/LinearFilmVideoStarSharpHalf.cjs");
const styles={linear:LinearFilmVideoStarSharpHalf};
function StarSharpHalf({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.StarSharpHalf=StarSharpHalf;
