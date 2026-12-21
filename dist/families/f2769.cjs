const {createElement}=require("react");
const {LinearFilmVideoFilmSlash}=require("../icons/LinearFilmVideoFilmSlash.cjs");
const styles={linear:LinearFilmVideoFilmSlash};
function FilmSlash({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.FilmSlash=FilmSlash;
